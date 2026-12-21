
//全局变量，存储文件信息
const file: {
  [key: string]: {
    filename: string
  }
} = {}

export function add(file_id: string, obj: {
  filename: string
}) {
  file[file_id] = obj
  // console.log('obj', obj)
  console.log('file', file)
}



//查询文件信息
export function getfile(file_id: string) {
  const id = file[file_id];
  return id
}




// /**
//  * 文件信息类型
//  */
// interface FileInfo {
//   filename: string;
// }

// /**
//  * 全局文件信息存储
//  */
// const fileMap = new Map<string, FileInfo>();

// /**
//  * 添加或更新文件信息
//  */
// export function add(file_id: string, info: FileInfo): void {
//   if (!file_id?.trim() || !info?.filename?.trim()) {
//     throw new Error("文件ID或文件名不能为空");
//   }

//   fileMap.set(file_id.trim(), {
//     filename: info.filename.trim()
//   });
// }

// /**
//  * 查询文件信息
//  */
// export function getfile(file_id: string): FileInfo | undefined {
//   if (!file_id?.trim()) {
//     return undefined;
//   }

//   const info = fileMap.get(file_id.trim());

//   return info ? { ...info } : undefined;
// }

// /**
//  * 判断文件是否存在
//  */
// export function hasFile(file_id: string): boolean {
//   return !!file_id?.trim() && fileMap.has(file_id.trim());
// }

// /**
//  * 删除文件信息
//  */
// export function removeFile(file_id: string): boolean {
//   return !!file_id?.trim() && fileMap.delete(file_id.trim());
// }

// /**
//  * 获取文件数量
//  */
// export function getFileCount(): number {
//   return fileMap.size;
// }

// /**
//  * 清空文件信息
//  */
// export function clearFiles(): void {
//   fileMap.clear();
// }


