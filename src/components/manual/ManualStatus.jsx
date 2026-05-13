import { FileText } from 'lucide-react';
import { Card } from '../common/Card';
import { formatFileSize } from '../../utils/helpers';

export function ManualStatus({ manual }) {
  return (
    <Card className="p-4 flex items-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center">
        <FileText className="w-5 h-5 text-brand-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 dark:text-gray-100 truncate">{manual.filename}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {manual.pageCount} pages &middot; {formatFileSize(manual.fileSize)}
        </p>
      </div>
    </Card>
  );
}
