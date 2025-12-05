export const imageFormatUri = (uri) => {
  let file = uri.split("/").pop();

  let match = /\.(\w+)$/.exec(file);

  let type = match ? `image/${match[1]}` : `image`;
  
  return { uri, name: file, type };
};
