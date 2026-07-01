import html2canvas from 'html2canvas';

interface ShareButtonProps {
  targetId: string;
  label?: string;
}

export default function ShareButton({ targetId, label = 'Share' }: ShareButtonProps) {
  const handleShare = async () => {
    const node = document.getElementById(targetId);
    if (!node) return;

    const canvas = await html2canvas(node);
    const link = document.createElement('a');
    link.download = 'github-wrapped.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <button
      onClick={handleShare}
      className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
    >
      {label}
    </button>
  );
}
