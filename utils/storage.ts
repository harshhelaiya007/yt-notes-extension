// storage utilities
export const saveNote = (videoId: string, note: any) => {
  // implementation
};

export function getNotes(): Promise<any[]> {
  return new Promise((resolve) => {
    chrome.storage.local.get(["notes"], (res) => {
      resolve(res.notes || []);
    });
  });
}
