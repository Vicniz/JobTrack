const button = document.getElementById("addJob");

button.addEventListener('submit', addJob);

function addJob(company, role, status){
    console.log("called");
    const jobTable = document.querySelector("table");
    const row = document.createElement('tr');
    const companyData = document.createElement('td');
    const roleData = document.createElement('td');
    companyData.textContent = company;
    row.append(companyData);
    row.append(roleData);

    if (status){
        const statusData = document.createElement('td');
        row.append(status);
    }
    jobTable.append(row);
    
}