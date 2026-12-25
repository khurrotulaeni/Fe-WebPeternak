import type { CSSProperties } from 'react';

export const authStyles = {
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxSizing: 'border-box',
    marginTop: '8px',
  } as CSSProperties,
  primary: {
    width: '100%',
    padding: '13px',
    marginTop: '25px',
    background: '#145331',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  } as CSSProperties,
  link: {
    background: 'none',
    border: 'none',
    padding: 0,
    color: '#145331',
    fontWeight: 700,
    cursor: 'pointer',
  } as CSSProperties,
};