const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const employeeCards = document.querySelectorAll(".employee-card");

function filterEmployees() {
    const searchText = searchInput.value.toLowerCase();
    const selectedDepartment = departmentFilter.value;

    employeeCards.forEach((card) => {
        const name = card.dataset.name.toLowerCase();
        const department = card.dataset.department;

        const matchesSearch = name.includes(searchText);

        const matchesDepartment =
            selectedDepartment === "All Departments" ||
            department === selectedDepartment;

        if (matchesSearch && matchesDepartment) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchInput.addEventListener("input", filterEmployees);
departmentFilter.addEventListener("change", filterEmployees);