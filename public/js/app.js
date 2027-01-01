
async function updateVisits() {
  try {
    const response = await fetch("/api/counter/visit", {
      method: "POST"
    });

    if (!response.ok) {
      throw new Error("Failed to update visits");
    }

    const data = await response.json();

    document.getElementById("visits").textContent =
      data.visits;
  } catch (error) {
    console.error("Visit counter error:", error);
  }
}

// 页面初始化
updateVisits();
loadTools();
