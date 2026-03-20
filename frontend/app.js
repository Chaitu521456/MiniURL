async function shorten() {
  const input = document.getElementById("urlInput").value.trim();
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";

  if (!input) {
    alert("Please enter a URL");
    return;
  }

  try {
    resultDiv.innerHTML = "Processing...";
    const data = await shortenUrl(input);

    if (!data.shortUrl) {
      throw new Error("Invalid response from server");
    }

    resultDiv.innerHTML = `
  <div class="result-box">
    <p>Your Short Link:</p>
    <a href="${data.shortUrl}" target="_blank">${data.shortUrl}</a>
    <br>
    <button class="copy-btn" onclick="copyLink('${data.shortUrl}')">
      Copy Link
    </button>
  </div>
`;

  } catch (err) {
    console.error(err);
    resultDiv.innerHTML = "";
    alert("Error: " + err.message);
  }
}

function copyLink(link) {
  navigator.clipboard.writeText(link)
    .then(() => {
      alert("Copied to clipboard!");
    })
    .catch(() => {
      alert("Failed to copy");
    });
}
