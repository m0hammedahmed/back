const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const getFilePath = (name) => path.join(dataDir, name);

const loadData = (fileName, defaults) => {
  const filePath = getFilePath(fileName);
  try {
    if (!fs.existsSync(filePath)) {
      if (defaults !== undefined) {
        fs.writeFileSync(filePath, JSON.stringify(defaults, null, 2));
        return Array.isArray(defaults) ? [...defaults] : { ...defaults };
      }
      return defaults;
    }
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to load ${fileName}:`, err);
    return Array.isArray(defaults) ? [...defaults] : { ...defaults };
  }
};

const saveData = (fileName, data) => {
  const filePath = getFilePath(fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

const generateId = () => Number(`${Date.now()}${Math.floor(Math.random() * 1000)}`);

module.exports = {
  loadData,
  saveData,
  generateId,
};


