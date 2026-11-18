export const bridges = [
  {
    slug: 'dragino',
    name: 'Dragino',
    appearance: 'Wit kastje met zes statuslampjes',
    sections: [
      { id: 'Bridge', label: 'Aansluiting' },
      { id: 'lampjes', label: 'Statuslampjes' },
      { id: 'Storingen', label: 'Storingen oplossen' },
    ],
  },
  {
    slug: 'cudy-ac1200',
    name: 'Cudy AC1200',
    appearance: 'Klein oranje kastje',
    sections: [
      { id: 'Bridge', label: 'Aansluiting' },
      { id: 'Storingen', label: 'Storingen oplossen' },
      { id: 'Wifi', label: 'Verbinden met wifi' },
    ],
  },
  {
    slug: 'cudy-wr3000',
    name: 'Cudy WR3000',
    appearance: 'Witte router',
    sections: [{ id: 'Bridge', label: 'Aansluiting' }],
  },
] as const;
