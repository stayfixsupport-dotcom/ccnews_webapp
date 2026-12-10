import { createFileRoute } from '@tanstack/react-router';
import { PrivacyPage } from '@/components/news/LegalPages';
import { newsHead } from '@/lib/news/store';

export const Route = createFileRoute('/privacy')({
  head: () => newsHead('Politique de confidentialité', 'Protection des données et confidentialité sur C.C.NEWS.'),
  component: PrivacyPage,
});

