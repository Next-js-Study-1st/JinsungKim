"use client";

import { useRouter } from "next/navigation";

type ModalProps = {
  children: React.ReactNode;
};

export function Modal({ children }: ModalProps) {
  const router = useRouter();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white">
        <div className="flex justify-end border-b border-line p-3">
          <button onClick={() => router.back()} className="rounded bg-zinc-200 px-3 py-1 text-sm">
            닫기
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
