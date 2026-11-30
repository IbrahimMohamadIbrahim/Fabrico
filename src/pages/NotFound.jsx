import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Button from '../components/common/Button';

export default function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <div className="bg-white bg-twill border-stitch p-12 rounded-[2px] space-y-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark">404</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
          Thread Not Found
        </h1>
        <p className="text-sm sm:text-base text-grey max-w-md mx-auto">
          The page you are looking for has been moved or retired from our archive.
        </p>
        <div className="pt-2">
          <Button to="/" variant="primary">
            Return Home
          </Button>
        </div>
      </div>
    </div>
  );
}
