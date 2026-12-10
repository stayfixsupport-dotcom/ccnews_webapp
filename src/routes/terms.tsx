import { createFileRoute } from '@tanstack/react-router';
import { TermsPage } from '@/components/news/LegalPages';
import { newsHead } from '@/lib/news/store';

export const Route = createFileRoute('/terms')({
  head: () => newsHead("Conditions d'utilisation", "Conditions générales d'utilisation de C.C.NEWS."),
  component: TermsPage,
});

