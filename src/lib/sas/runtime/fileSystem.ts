export interface VirtualFile { name: string; text?: string; sheets?: Record<string, string[][]> }
export interface RunRequest { code: string; files: VirtualFile[] }
export class FileSystem {
  constructor(private files: VirtualFile[] = []) {}
  get(name: string): VirtualFile {
    const file = this.files.find(f => f.name === name);
    if (!file) throw Error('File not found: ' + name + '. Upload it first.');
    return file;
  }
}
