let inputDay = document.querySelector(".num-day");
let inputMonth = document.querySelector(".num-month");
let inputYear = document.querySelector(".num-year");
let imgButton = document.querySelector(".img");
let spanYears = document.querySelector(".year-span");
let spanMonths = document.querySelector(".month-span");
let spanDays = document.querySelector(".day-span");
let required = document.querySelectorAll(".required");
let titleDay = document.querySelectorAll(".title-day");
let allInput = document.querySelectorAll("input");
let spanner = document.querySelectorAll(".spanner");

console.log(spanner)

imgButton.onclick = function () {
    allInput.forEach((ele, ind) => {
        if (allInput[ind].value === "") {
            required[ind].classList.remove("hide")
            titleDay[ind].style.cssText = "color:var(--red-400);"
            return;
        } else {
            required[ind].classList.add("hide")
            titleDay[ind].style.cssText = "color:var(--grey-500);"

        }
        let day = Number(inputDay.value);
        let month = Number(inputMonth.value);
        let year = Number(inputYear.value);

        let today = new Date();
        let birthday = new Date(`${month}-${day}-${year}`);

        let ageDay = today.getDate() - birthday.getDate();
        let ageMonth = today.getMonth() - birthday.getMonth();
        let ageYear = today.getFullYear() - birthday.getFullYear();

        if (ageDay < 0) {
            ageMonth--;
            let prvMonth = new Date(today.getFullYear(), today.getMonth(), 0);

            ageDay += prvMonth.getDate();


        }

        if (ageMonth < 0) {
            ageYear--;
            ageMonth += 12;
        }

        spanYears.textContent = ageYear;
        spanMonths.textContent = ageMonth;
        spanDays.textContent = ageDay;
    })

}



