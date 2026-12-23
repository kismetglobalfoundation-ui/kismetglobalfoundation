import { buildPageMetadata } from '@/lib/seo';
import { Matrix404Stage } from '@/components/shared/Matrix404Canvas';

export const metadata = buildPageMetadata({
  title: '404 — Page Not Found',
  description: 'The page you are looking for could not be found on Kismet Global Foundation.',
  path: '/404',
});

export default function NotFound() {
  return <Matrix404Stage />;
}
