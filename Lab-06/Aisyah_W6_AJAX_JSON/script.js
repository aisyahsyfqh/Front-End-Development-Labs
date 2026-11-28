// Run when webpage is ready
$(document).ready(function () {

    // Function to display students
    function displayStudents(students) {

        // Clear old data
        $("#studentContainer").html("");

        // Loop students data
        students.forEach(function (student) {

            // Add student card
            $("#studentContainer").append(`

                <div class="card">

                    <div class="top-bar"></div>

                    <div class="content">

                        <div class="student-name">
                            ${student.name}
                        </div>

                        <div class="course">
                            ${student.course}
                        </div>

                        <div class="info">
                            <p><b>Age:</b> ${student.age}</p>
                        </div>

                        <div class="cgpa">
                            CGPA: ${student.cgpa}
                        </div>

                    </div>

                </div>

            `);

        });

        // Fade effect
        $(".card").hide().fadeIn(800);

    }

    // Get JSON data
    $.getJSON("data.json", function (data) {

        // Display all students
        displayStudents(data.students);

        // Search student
        $("#search").on("keyup", function () {

            let value = $(this).val().toLowerCase();

            // Filter student name
            let filteredStudents = data.students.filter(function (student) {

                return student.name.toLowerCase().includes(value);

            });

            // Display filtered student
            displayStudents(filteredStudents);

        });

    });

});