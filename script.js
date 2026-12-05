document.addEventListener("DOMContentLoaded", function () {

    // GET ELEMENTS
    const toggleActivities = document.getElementById("toggleActivities");
    const toggleRants = document.getElementById("toggleRants");

    const activitiesContent = document.getElementById("activitiesContent");
    const rantsContent = document.getElementById("rantsContent");


    // LEARNING ACTIVITIES
    toggleActivities.addEventListener("click", function () {

        activitiesContent.hidden = !activitiesContent.hidden;

        if (activitiesContent.hidden) {
            toggleActivities.textContent = "+";
        } else {
            toggleActivities.textContent = "−";
        }

    });


    // ACTIVITY RANTS
    toggleRants.addEventListener("click", function () {

        rantsContent.hidden = !rantsContent.hidden;

        if (rantsContent.hidden) {
            toggleRants.textContent = "+";
        } else {
            toggleRants.textContent = "−";
        }

    });

});
