import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Alert,
  CircularProgress,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  useTheme,
  useMediaQuery,
  Stack,
} from '@mui/material';
import {
  Visibility,
  Refresh,
  DirectionsBus,
  CalendarToday,
  Build,
  ToggleOn,
  ToggleOff,
} from '@mui/icons-material';
import { useBuses } from '../hooks/useBuses';
import { Bus } from '../types';

// Componente de tarjeta para móviles
const BusCard: React.FC<{ bus: Bus; onViewDetails: (id: number) => void }> = ({
  bus,
  onViewDetails,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ pb: '16px !important' }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box>
            <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 600 }}>
              Bus #{bus.busNumber}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {bus.plate}
            </Typography>
          </Box>
          <Chip
            label={bus.active ? 'Activo' : 'Inactivo'}
            color={bus.active ? 'success' : 'error'}
            size="small"
            icon={bus.active ? <ToggleOn /> : <ToggleOff />}
          />
        </Box>

        <Stack spacing={1.5}>
          <Box display="flex" alignItems="center" gap={1}>
            <DirectionsBus fontSize="small" color="action" />
            <Typography variant="body2">
              <strong>Marca:</strong> {bus.brandName}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={1}>
            <CalendarToday fontSize="small" color="action" />
            <Typography variant="body2">
              <strong>Creado:</strong> {formatDate(bus.createdAt)}
            </Typography>
          </Box>

          <Box display="flex" alignItems="flex-start" gap={1}>
            <Build fontSize="small" color="action" sx={{ mt: 0.25 }} />
            <Typography variant="body2" sx={{ flex: 1 }}>
              <strong>Características:</strong> {bus.characteristics}
            </Typography>
          </Box>
        </Stack>

        <Box display="flex" justifyContent="flex-end" mt={2}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<Visibility />}
            onClick={() => onViewDetails(bus.id)}
            sx={{ borderRadius: 2 }}
          >
            Ver Detalles
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

const BusList: React.FC = () => {
  const {
    buses,
    loading,
    error,
    pagination,
    fetchBuses,
    getBusById,
    handlePageChange,
    handlePageSizeChange,
  } = useBuses();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const handleViewDetails = async (busId: number) => {
    try {
      setDetailLoading(true);
      setDetailError(null);
      const bus = await getBusById(busId);
      setSelectedBus(bus);
    } catch (err: any) {
      setDetailError(err.message);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setSelectedBus(null);
    setDetailError(null);
  };

  const handleRefresh = () => {
    fetchBuses({
      page: pagination.page,
      size: pagination.size,
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Box>
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant={isMobile ? "h5" : "h4"} component="h2" sx={{ fontWeight: 600 }}>
              {isMobile ? "Buses" : "Lista de Buses"}
            </Typography>
            <IconButton
              onClick={handleRefresh}
              disabled={loading}
              sx={{
                bgcolor: theme.palette.primary.main,
                color: 'white',
                '&:hover': { bgcolor: theme.palette.primary.dark },
                '&:disabled': { bgcolor: theme.palette.action.disabled },
              }}
            >
              <Refresh />
            </IconButton>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {loading ? (
            <Box display="flex" justifyContent="center" py={6}>
              <CircularProgress size={40} />
            </Box>
          ) : (
            <>
              {isMobile ? (
                // Vista móvil con tarjetas
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {pagination.totalElements} buses encontrados
                  </Typography>
                  {buses.length === 0 ? (
                    <Box textAlign="center" py={4}>
                      <Typography variant="body1" color="text.secondary">
                        No hay buses para mostrar
                      </Typography>
                    </Box>
                  ) : (
                    buses.map((bus) => (
                      <BusCard
                        key={bus.id}
                        bus={bus}
                        onViewDetails={handleViewDetails}
                      />
                    ))
                  )}
                </Box>
              ) : (
                // Vista desktop con tabla
                <TableContainer component={Paper} elevation={0}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>ID</strong></TableCell>
                        <TableCell><strong>Número</strong></TableCell>
                        <TableCell><strong>Placa</strong></TableCell>
                        <TableCell><strong>Marca</strong></TableCell>
                        <TableCell><strong>Estado</strong></TableCell>
                        <TableCell><strong>Fecha Creación</strong></TableCell>
                        <TableCell align="center"><strong>Acciones</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {buses.map((bus) => (
                        <TableRow key={bus.id} hover>
                          <TableCell>{bus.id}</TableCell>
                          <TableCell>{bus.busNumber}</TableCell>
                          <TableCell>{bus.plate}</TableCell>
                          <TableCell>{bus.brandName}</TableCell>
                          <TableCell>
                            <Chip
                              label={bus.active ? 'Activo' : 'Inactivo'}
                              color={bus.active ? 'success' : 'error'}
                              size="small"
                              icon={bus.active ? <ToggleOn /> : <ToggleOff />}
                            />
                          </TableCell>
                          <TableCell>{formatDate(bus.createdAt)}</TableCell>
                          <TableCell align="center">
                            <IconButton
                              color="primary"
                              onClick={() => handleViewDetails(bus.id)}
                              size="small"
                            >
                              <Visibility />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              <Box mt={2}>
                <TablePagination
                  component="div"
                  count={pagination.totalElements}
                  page={pagination.page}
                  onPageChange={(_, newPage) => handlePageChange(newPage)}
                  rowsPerPage={pagination.size}
                  onRowsPerPageChange={(e) => handlePageSizeChange(parseInt(e.target.value))}
                  rowsPerPageOptions={[5, 10, 25, 50]}
                  labelRowsPerPage={isMobile ? "Por página:" : "Filas por página:"}
                  labelDisplayedRows={({ from, to, count }) =>
                    isMobile
                      ? `${from}-${to} de ${count}`
                      : `${from}-${to} de ${count !== -1 ? count : `más de ${to}`}`
                  }
                  sx={{
                    '& .MuiTablePagination-toolbar': {
                      flexDirection: isMobile ? 'column' : 'row',
                      gap: isMobile ? 1 : 0,
                      alignItems: isMobile ? 'stretch' : 'center',
                    },
                    '& .MuiTablePagination-spacer': {
                      display: isMobile ? 'none' : 'flex',
                    },
                  }}
                />
              </Box>
            </>
          )}
        </CardContent>
      </Card>

      {/* Dialog para mostrar detalles del bus */}
      <Dialog
        open={!!selectedBus || detailLoading}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Detalles del Bus {selectedBus ? `#${selectedBus.busNumber}` : ''}
        </DialogTitle>
        <DialogContent>
          {detailLoading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : detailError ? (
            <Alert severity="error">{detailError}</Alert>
          ) : selectedBus ? (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  ID:
                </Typography>
                <Typography variant="body1">{selectedBus.id}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Número de Bus:
                </Typography>
                <Typography variant="body1">{selectedBus.busNumber}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Placa:
                </Typography>
                <Typography variant="body1">{selectedBus.plate}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Marca:
                </Typography>
                <Typography variant="body1">{selectedBus.brandName}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Estado:
                </Typography>
                <Chip
                  label={selectedBus.active ? 'Activo' : 'Inactivo'}
                  color={selectedBus.active ? 'success' : 'error'}
                  size="small"
                />
              </Grid>
              <Grid size={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Fecha de Creación:
                </Typography>
                <Typography variant="body1">
                  {formatDate(selectedBus.createdAt)}
                </Typography>
              </Grid>
              <Grid size={12}>
                <Typography variant="subtitle2" color="text.secondary">
                  Características:
                </Typography>
                <Typography variant="body1">{selectedBus.characteristics}</Typography>
              </Grid>
            </Grid>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BusList;