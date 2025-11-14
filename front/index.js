const URL = "http://localhost:3000/todos";

// METHOD GET
async function getTodos() 
{
  try 
  {
    const response = await fetch(URL);
    const todos = await response.json();
    const container = document.getElementById("todolist");
    container.innerHTML = "";
    const table = document.createElement("table");
    table.border = "1";
    table.style.borderCollapse = "collapse";
    table.style.marginTop = "20px";
    const header = document.createElement("tr");
    const headers = ["ID", "TITLE", "COMMENTS", "STATUS"];

    headers.forEach((text) => 
    {
      const th = document.createElement("th");
      th.textContent = text;
      th.style.padding = "6px 12px";
      header.appendChild(th);
    });

    table.appendChild(header);
    todos.forEach((todo) => 
    {
      const tr = document.createElement("tr");
      const tdId = document.createElement("td");
      tdId.textContent = todo.id;
      const tdTitle = document.createElement("td");
      tdTitle.textContent = todo.title;
      const tdComments = document.createElement("td");
      tdComments.textContent = todo.comments;
      const tdStatus = document.createElement("td");
      tdStatus.textContent = todo.status;

      [tdId, tdTitle, tdComments, tdStatus].forEach(td => {
        td.style.padding = "6px 12px";
      });

      tr.appendChild(tdId);
      tr.appendChild(tdTitle);
      tr.appendChild(tdComments);
      tr.appendChild(tdStatus);
      table.appendChild(tr);
    });
    container.appendChild(table);
  } 
  catch (err) 
  {
    console.log(err);
  }
}

const btn = document.getElementById("todoBtn");
btn.addEventListener("click", getTodos);
