type DocumentSummary = {
  id: string;
  title: string;
  body: string;
};

const form = document.querySelector<HTMLFormElement>("#search-form")!;
const search = document.querySelector<HTMLInputElement>("#search")!;
const list = document.querySelector<HTMLUListElement>("#documents")!;
const statusElement = document.querySelector<HTMLParagraphElement>("#status")!;

async function loadDocuments(query: string): Promise<void> {
  statusElement.textContent = "Loading...";
  const token = localStorage.getItem("token") ?? "";
  const response = await fetch(`http://localhost:3000/api/documents?q=${query}`, {
    headers: { authorization: `Bearer ${token}` }
  });

  if (!response.ok) {
    statusElement.textContent = `Request failed: ${response.status}`;
    return;
  }

  const payload = (await response.json()) as { documents: DocumentSummary[] };
  list.innerHTML = payload.documents
    .map((document) => `<li><h2>${document.title}</h2><p>${document.body}</p></li>`)
    .join("");
  statusElement.textContent = `${payload.documents.length} document(s)`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  void loadDocuments(search.value);
});
