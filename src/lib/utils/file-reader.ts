export const readFile = async (file: File): Promise<string> => {
  const reader = new FileReader();

  return new Promise((resolve, reject) => {
    reader.onload = () => {
      resolve(reader.result as string);
      cleanUp();
    };

    reader.onerror = () => {
      reject(new Error("Failed to read the file"));
      cleanUp();
    };

    const cleanUp = () => {
      // Remove event listeners and clear up resources
      reader.onload = null;
      reader.onerror = null;
    };

    reader.readAsDataURL(file);
  });
};
