
type ChatMessage = {
  who: 'me' | 'other';
  message: string;
};

export type PengaduanData = {
  id: number;
  pelapor: string;
  jenis: string;
  dilaporkan: string;
  status: string;
  chat: ChatMessage[];
};

type PengaduanDetailProps = {
  data: PengaduanData;
  onClose: () => void;
};

export default function PengaduanDetail({
  data,
  onClose,
}: PengaduanDetailProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-5">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-base font-bold text-slate-900">
            Detail Pengaduan
          </h2>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-xl"
          >
            &times;
          </button>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 text-xs space-y-2">
          <p>Pelapor: <b>{data.pelapor}</b></p>
          <p>Dilaporkan: <b>{data.dilaporkan}</b></p>
          <p>Jenis Pengaduan: <b>{data.jenis}</b></p>
          <p>Status: <b>{data.status}</b></p>
        </div>

        <h3 className="text-sm font-semibold mt-5 mb-3">
          Riwayat Percakapan
        </h3>

        <div className="bg-slate-50 rounded-lg p-4 flex flex-col gap-3 max-h-64 overflow-y-auto">
          {data.chat.length > 0 ? (
            data.chat.map((chat, index) => (
              <div
                key={index}
                className={`rounded-lg border border-slate-100 p-3 text-xs leading-relaxed max-w-[85%] ${
                  chat.who === 'me'
                    ? 'self-end bg-green-100'
                    : 'self-start bg-white'
                }`}
              >
                {chat.message}
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 text-center">
              Belum ada percakapan.
            </p>
          )}
        </div>

        <div className="flex justify-end mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#145331] text-white rounded-lg text-xs hover:bg-green-900"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
