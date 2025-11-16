import { jwtDecode } from 'jwt-decode';
import { api } from '../api/api';

export class TokenManager {
  private static isRefreshing = false;
  private static refreshPromise: Promise<string> | null = null;
  private static refreshAttempts = new Map<string, Promise<string | null>>();

  // ===== Basic Token Operations =====
  static getToken(): string | null {
    return localStorage.getItem('Authorization');
  }

  static getRefreshToken(): string | null {
    return localStorage.getItem('RefreshToken');
  }

  static setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('Authorization', accessToken);
    localStorage.setItem('RefreshToken', refreshToken);
  }

  static clearTokens(): void {
    localStorage.removeItem('Authorization');
    localStorage.removeItem('RefreshToken');
  }

  // ===== Token Validation =====
  static isTokenValid(token: string): boolean {
    try {
      const decoded = jwtDecode<any>(token);
      const currentTime = Date.now() / 1000;
      return decoded.exp > currentTime;
    } catch (error) {
      return false;
    }
  }

  static isTokenExpired(token: string): boolean {
    try {
      const decoded = jwtDecode<any>(token);
      const currentTime = Date.now() / 1000;
      return decoded.exp <= currentTime;
    } catch (error) {
      return true; // Treat invalid tokens as expired
    }
  }

  static isTokenExpiringSoon(
    token: string,
    bufferMinutes: number = 1
  ): boolean {
    try {
      const decoded = jwtDecode<any>(token);
      const currentTime = Date.now() / 1000;
      const bufferTime = bufferMinutes * 60; // Convert minutes to seconds

      return decoded.exp < currentTime + bufferTime;
    } catch (error) {
      return true; // Treat invalid tokens as expired
    }
  }

  // ===== User Extraction =====
  static getUserFromToken(): any | null {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      const decoded = jwtDecode<any>(token);

      // Check if token is expired
      if (this.isTokenExpired(token)) {
        this.clearTokens();
        return null;
      }

      return decoded;
    } catch (error) {
      this.clearTokens();
      return null;
    }
  }

  static getUserFromSpecificToken(token: string): any | null {
    if (!token) return null;

    try {
      const decoded = jwtDecode<any>(token);

      // Check if token is expired
      if (this.isTokenExpired(token)) {
        return null;
      }

      return decoded;
    } catch (error) {
      return null;
    }
  }

  // ===== Authentication Status =====
  static isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;

    return this.isTokenValid(token);
  }

  static hasValidTokens(): boolean {
    const accessToken = this.getToken();
    const refreshToken = this.getRefreshToken();

    // At minimum, we need a refresh token
    if (!refreshToken) return false;

    // If we have an access token, check if it's valid
    if (accessToken) {
      return this.isTokenValid(accessToken);
    }

    // If no access token but we have refresh token, we can potentially refresh
    return true;
  }

  // ===== Role Management =====
  static getUserRole(): any['role'] | null {
    const user = this.getUserFromToken();
    return user?.role || null;
  }

  static hasRole(requiredRole: any['role']): boolean {
    const userRole = this.getUserRole();
    return userRole === requiredRole;
  }

  static hasAnyRole(requiredRoles: any['role'][]): boolean {
    const userRole = this.getUserRole();

    // If no user role, try to get it directly from token
    if (userRole === null) {
      const user = this.getUserFromToken();
      if (user && user.role !== undefined) {
        return requiredRoles.includes(user.role);
      }
    }

    return userRole ? requiredRoles.includes(userRole) : false;
  }

  // ===== Enhanced Token Refresh Logic with Concurrency Control =====
  static async refreshTokenIfNeeded(): Promise<string | null> {
    const currentToken = this.getToken();
    const refreshToken = this.getRefreshToken();

    if (!refreshToken) {
      return null;
    }

    // If no current token, try to refresh
    if (!currentToken) {
      return await this.performRefresh(refreshToken);
    }

    // Check if token is expiring within buffer time
    if (!this.isTokenExpiringSoon(currentToken, 1)) {
      //
      return currentToken; // Token is still valid
    }

    return await this.performRefresh(refreshToken);
  }

  static async forceRefresh(): Promise<string | null> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return null;
    }

    return await this.performRefresh(refreshToken);
  }

  // Enhanced performRefresh with better concurrency control
  private static async performRefresh(
    refreshToken: string
  ): Promise<string | null> {
    const refreshKey = `refresh_${refreshToken.slice(-10)}`; // Use last 10 chars as key

    // If there's already a refresh attempt for this token, wait for it
    if (this.refreshAttempts.has(refreshKey)) {
      try {
        return await this.refreshAttempts.get(refreshKey)!;
      } catch (error) {
        return null;
      }
    }

    // Start new refresh attempt

    const refreshPromise = this.executeRefresh(refreshToken);
    this.refreshAttempts.set(refreshKey, refreshPromise);

    try {
      const result = await refreshPromise;
      return result;
    } catch (error) {
      this.clearTokens();
      window.location.href = '/';
      return null;
    } finally {
      // Clean up the refresh attempt
      this.refreshAttempts.delete(refreshKey);
    }
  }

  private static async executeRefresh(
    refreshToken: string
  ): Promise<string | null> {
    try {
      const { data } = await api.auth.refreshToken({ refreshToken });

      if (data.accessToken && data.refreshToken) {
        this.setTokens(data.accessToken, data.refreshToken);
        return data.accessToken;
      } else {
        throw new Error('Invalid refresh response format');
      }
    } catch (error) {
      throw error;
    }
  }

  // ===== Token Information =====
  static getTokenInfo(): {
    hasAccessToken: boolean;
    hasRefreshToken: boolean;
    isAccessTokenValid: boolean;
    isAccessTokenExpired: boolean;
    isAccessTokenExpiringSoon: boolean;
    userRole: any['role'] | null;
    userEmail: string | null;
    tokenExpiry: Date | null;
  } {
    const accessToken = this.getToken();
    const refreshToken = this.getRefreshToken();
    const user = this.getUserFromToken();

    let tokenExpiry: Date | null = null;
    if (accessToken) {
      try {
        const decoded = jwtDecode<any>(accessToken);
        tokenExpiry = new Date(decoded.exp * 1000);
      } catch (error) {
        // Token is invalid
      }
    }

    return {
      hasAccessToken: !!accessToken,
      hasRefreshToken: !!refreshToken,
      isAccessTokenValid: accessToken ? this.isTokenValid(accessToken) : false,
      isAccessTokenExpired: accessToken
        ? this.isTokenExpired(accessToken)
        : true,
      isAccessTokenExpiringSoon: accessToken
        ? this.isTokenExpiringSoon(accessToken, 1)
        : true,
      userRole: user?.role || null,
      userEmail: user?.email || null,
      tokenExpiry,
    };
  }

  // ===== Cleanup and Logout =====
  static clearRefreshAttempts(): void {
    this.refreshAttempts.clear();
  }

  static logout(): void {
    this.clearTokens();
    this.clearRefreshAttempts();

    // Cancel any ongoing refresh
    if (this.isRefreshing) {
      this.isRefreshing = false;
      this.refreshPromise = null;
    }

    // Redirect to login
    window.location.href = '/';
  }

  // ===== Debug Helpers =====
  static debugTokenInfo(): void {
    const info = this.getTokenInfo();
    console.group('🔐 Token Manager Debug Info');
    console.log('Has Access Token:', info.hasAccessToken);
    console.log('Has Refresh Token:', info.hasRefreshToken);
    console.log('Is Access Token Valid:', info.isAccessTokenValid);
    console.log('Is Access Token Expired:', info.isAccessTokenExpired);
    console.log(
      'Is Access Token Expiring Soon:',
      info.isAccessTokenExpiringSoon
    );
    console.log('User Role:', info.userRole);
    console.log('User Email:', info.userEmail);
    console.log('Token Expiry:', info.tokenExpiry);
    console.log('Active Refresh Attempts:', this.refreshAttempts.size);
    console.groupEnd();
  }
}
