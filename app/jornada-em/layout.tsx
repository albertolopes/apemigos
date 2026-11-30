import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jornada do paciente com Esclerose Múltipla | Apemigos',
  description:
    'Guia da Apemigos sobre a jornada do paciente com Esclerose Múltipla: diagnóstico, tratamento, acompanhamento, qualidade de vida, direitos e organização do cuidado.',
  alternates: {
    canonical: '/jornada-em',
  },
  openGraph: {
    title: 'Jornada do paciente com Esclerose Múltipla | Apemigos',
    description:
      'Informação clara para entender cada etapa da jornada com Esclerose Múltipla e transformar conhecimento em próximos passos de cuidado.',
    url: '/jornada-em',
    type: 'article',
  },
};

export default function JornadaEMLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
