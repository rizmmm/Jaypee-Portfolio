document.addEventListener("DOMContentLoaded", function () {

    // STORAGE
    let activities = JSON.parse(localStorage.getItem("activities")) || [];
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    let editingActivity = null;
    let editingNote = null;


    // ELEMENTS
    const toggleActivities = document.getElementById("toggleActivities");
    const toggleRants = document.getElementById("toggleRants");

    const activitiesContent = document.getElementById("activitiesContent");
    const rantsContent = document.getElementById("rantsContent");

    const addActivity = document.getElementById("addActivity");
    const addNote = document.getElementById("addNote");

    const activityForm = document.getElementById("activityForm");
    const noteForm = document.getElementById("noteForm");


    // EXPAND AND COLLAPSE
    toggleActivities.addEventListener("click", function () {

        activitiesContent.hidden = !activitiesContent.hidden;

        toggleActivities.textContent =
            activitiesContent.hidden ? "+" : "−";

    });

    toggleRants.addEventListener("click", function () {

        rantsContent.hidden = !rantsContent.hidden;

        toggleRants.textContent =
            rantsContent.hidden ? "+" : "−";

    });


    // SHOW FORMS
    addActivity.addEventListener("click", function () {
        editingActivity = null;
        activityForm.hidden = false;

        document.getElementById("activityTitle").value = "";
        document.getElementById("activityDescription").value = "";
        document.getElementById("activityImage").value = "";
    });

    addNote.addEventListener("click", function () {
        editingNote = null;
        noteForm.hidden = false;

        document.getElementById("noteTitle").value = "";
        document.getElementById("noteText").value = "";
    });


    // CANCEL FORMS
    document.getElementById("cancelActivity").addEventListener("click", function () {
        activityForm.hidden = true;
        editingActivity = null;
    });

    document.getElementById("cancelNote").addEventListener("click", function () {
        noteForm.hidden = true;
        editingNote = null;
    });


    // SAVE ACTIVITY
    document.getElementById("saveActivity").addEventListener("click", function () {

        const title = document.getElementById("activityTitle").value.trim();
        const description = document.getElementById("activityDescription").value.trim();
        const file = document.getElementById("activityImage").files[0];

        if (!title) {
            alert("Please enter an activity title.");
            return;
        }

        if (!editingActivity && !file) {
            alert("Please upload an activity photo.");
            return;
        }

        function finishSaving(image) {

            const activity = {
                title: title,
                description: description,
                image: image
            };

            if (editingActivity !== null) {
                activities[editingActivity] = activity;
            } else {
                activities.push(activity);
            }

            localStorage.setItem("activities", JSON.stringify(activities));

            renderActivities();

            activityForm.hidden = true;
            editingActivity = null;
        }

        if (file) {

            if (!file.type.startsWith("image/")) {
                alert("Please select an image file.");
                return;
            }

            if (file.size > 2 * 1024 * 1024) {
                alert("Please choose an image smaller than 2 MB.");
                return;
            }

            const reader = new FileReader();

            reader.onload = function (event) {
                finishSaving(event.target.result);
            };

            reader.readAsDataURL(file);

        } else if (editingActivity !== null) {

            finishSaving(activities[editingActivity].image);

        }

    });


    // DISPLAY ACTIVITIES
    function renderActivities() {

        const activityList = document.getElementById("activityList");

        activityList.innerHTML = "";

        activities.forEach(function (activity, index) {

            const item = document.createElement("div");
            item.className = "activity-item";

            const image = document.createElement("img");
            image.src = activity.image;
            image.alt = activity.title;

            const title = document.createElement("h3");
            title.textContent = activity.title;

            const description = document.createElement("p");
            description.textContent = activity.description;

            const actions = document.createElement("div");
            actions.className = "entry-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function () {

                editingActivity = index;

                document.getElementById("activityTitle").value = activity.title;
                document.getElementById("activityDescription").value = activity.description;

                activityForm.hidden = false;

            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function () {

                if (confirm("Delete this activity?")) {

                    activities.splice(index, 1);

                    localStorage.setItem("activities", JSON.stringify(activities));

                    renderActivities();

                }

            });

            actions.append(editButton, deleteButton);

            item.append(image, title, description, actions);

            activityList.appendChild(item);

        });

    }


    // SAVE NOTE
    document.getElementById("saveNote").addEventListener("click", function () {

        const title = document.getElementById("noteTitle").value.trim();
        const text = document.getElementById("noteText").value.trim();

        if (!title || !text) {
            alert("Please complete your note.");
            return;
        }

        const note = {
            title: title,
            text: text
        };

        if (editingNote !== null) {
            notes[editingNote] = note;
        } else {
            notes.push(note);
        }

        localStorage.setItem("notes", JSON.stringify(notes));

        renderNotes();

        noteForm.hidden = true;
        editingNote = null;

    });


    // DISPLAY NOTES
    function renderNotes() {

        const notesList = document.getElementById("notesList");

        notesList.innerHTML = "";

        notes.forEach(function (note, index) {

            const item = document.createElement("div");
            item.className = "note-item";

            const title = document.createElement("h3");
            title.textContent = note.title;

            const text = document.createElement("p");
            text.textContent = note.text;

            const actions = document.createElement("div");
            actions.className = "entry-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function () {

                editingNote = index;

                document.getElementById("noteTitle").value = note.title;
                document.getElementById("noteText").value = note.text;

                noteForm.hidden = false;

            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function () {

                if (confirm("Delete this note?")) {

                    notes.splice(index, 1);

                    localStorage.setItem("notes", JSON.stringify(notes));

                    renderNotes();

                }

            });

            actions.append(editButton, deleteButton);

            item.append(title, text, actions);

            notesList.appendChild(item);

        });

    }


    // LOAD SAVED CONTENT
    renderActivities();
    renderNotes();

});