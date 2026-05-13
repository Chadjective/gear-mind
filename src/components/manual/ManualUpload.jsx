import { FileUpload } from '../common/FileUpload';
import { toast } from '../common/Toast';
import { MAX_FILE_SIZE } from '../../utils/constants';
import { validatePdfFile } from '../../utils/validators';

export function ManualUpload({ onUpload, disabled }) {
  const handleFile = (file, sizeError) => {
    if (sizeError) {
      toast.error(sizeError);
      return;
    }
    const error = validatePdfFile(file);
    if (error) {
      toast.error(error);
      return;
    }
    onUpload(file);
  };

  return (
    <FileUpload
      onFile={handleFile}
      accept=".pdf"
      maxSize={MAX_FILE_SIZE}
      disabled={disabled}
    />
  );
}
