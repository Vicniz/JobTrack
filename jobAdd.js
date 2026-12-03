function addJob(company, role){
    const jobTable = document.querySelector("table");
    const row = document.createElement('tr');
    const companyData = document.createElement('td')
    companyData.textContent = company;
    row.append(companyData);
    jobTable.append(row);
    
}