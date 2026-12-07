export const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString('es-MX', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '-';

export const fmtDateTime = (d) =>
  d
    ? new Date(d).toLocaleString('es-MX', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '-';

export const fmtMoney = (n) =>
  `$ ${Number(n || 0).toLocaleString('es-MX', { maximumFractionDigits: 0 })}`;

export const fmtNum = (n, dec = 1) =>
  Number(n || 0).toLocaleString('es-MX', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
