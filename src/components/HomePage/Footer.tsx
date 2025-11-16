import { Box, Container, Grid, Link, Typography } from '@mui/material';
import React from 'react';

const Footer: React.FC = () => {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Demo', 'API'],
    Support: ['Help Center', 'Contact', 'Community', 'Status'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
  };

  const legalLinks = ['Privacy', 'Terms', 'Cookies'];

  return (
    <Box
      component="footer"
      sx={{
        borderTop: '2px solid',
        borderColor: 'divider',
        py: 8,
        px: 2,
        backgroundColor: 'rgba(45, 39, 35, 0.2)',
      }}
    >
      <Container maxWidth="lg">
        {/* Main Footer Content */}
        <Grid container spacing={4}>
          {/* Logo and Description */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  backgroundColor: 'primary.main',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'owl-breathe 4s ease-in-out infinite',
                }}
              >
                <Typography sx={{ fontSize: '24px' }}>🦉</Typography>
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 'bold',
                  background: (theme) =>
                    `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Owl
              </Typography>
            </Box>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                lineHeight: 1.6,
                maxWidth: '300px',
              }}
            >
              Your AI-powered student assistant for creating, assigning, and
              tracking educational activities.
            </Typography>
          </Grid>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <Grid size={{ xs: 12, sm: 4, md: 2 }} key={category}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 'bold',
                  color: 'text.primary',
                  mb: 2,
                }}
              >
                {category}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {links.map((link) => (
                  <Link
                    key={link}
                    href="#"
                    color="text.secondary"
                    sx={{
                      textDecoration: 'none',
                      cursor: 'pointer',
                      '&:hover': {
                        color: 'text.primary',
                      },
                    }}
                  >
                    {link}
                  </Link>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom Footer */}
        <Box
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            mt: 6,
            pt: 4,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            &copy; 2024 Owl. All rights reserved.
          </Typography>
          <Box
            sx={{
              display: 'flex',
              gap: 3,
            }}
          >
            {legalLinks.map((link) => (
              <Link
                key={link}
                href="#"
                color="text.secondary"
                sx={{
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': {
                    color: 'text.primary',
                  },
                }}
              >
                {link}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
