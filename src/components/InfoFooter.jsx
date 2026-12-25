function InfoFooter() {
  return (
    <div className="mt-12 pt-6 border-t border-neutral-800/80">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-neutral-600">
        <div>
          <div className="text-neutral-400 mb-1 font-medium">MD5 / NTLM</div>
          <div className="font-mono">32 hex chars</div>
        </div>
        <div>
          <div className="text-neutral-400 mb-1 font-medium">
            SHA-1 / RIPEMD
          </div>
          <div className="font-mono">40 hex chars</div>
        </div>
        <div>
          <div className="text-neutral-400 mb-1 font-medium">SHA-256</div>
          <div className="font-mono">64 hex chars</div>
        </div>
      </div>
    </div>
  );
}

export default InfoFooter;
