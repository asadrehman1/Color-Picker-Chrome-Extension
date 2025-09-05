const btn = document.querySelector(".color-picker-button");
const colorGrid = document.querySelector(".color-grid");
const colorHex = document.querySelector(".color-hex");

btn.addEventListener("click", async () => {
  const color = chrome.storage.sync.get("color", ({ color }) => color);
  console.log(color);
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript(
    {
      target: { tabId: tab.id },
      func: pickColor,
    },
    async (result) => {
      const [data] = result;
      if (data.result) {
        const color = data.result.sRGBHex;
        colorGrid.style.backgroundColor = color;
        colorHex.innerText = color;
        try {
            await navigator.clipboard.writeText(color);
        } catch (error) {
            console.error(error);
        }
      }
    }
  );
});

async function pickColor() {
  try {
    const eyeDropper = new EyeDropper();
    return await eyeDropper.open();
  } catch (error) {
    console.error(error);
  }
}
