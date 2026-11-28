// script.js

$(document).ready(function () {

    // Change Color Button
    $("#colorBtn").click(function () {

        $("#box").css({
            "background": "linear-gradient(to bottom right, #ffb6c1, #ff85a2)"
        });

        $("#status").text("Color changed!");

    });


    // Hover Event
    $("#box").hover(

        function () {

            $(this).css({
                "transform": "scale(1.08)",
                "box-shadow": "0 15px 30px rgba(128, 0, 64, 0.4)"
            });

            $("#status").text("Mouse is hovering on the box!");

        },

        function () {

            $(this).css({
                "transform": "scale(1)",
                "box-shadow": "0 8px 20px rgba(128, 0, 64, 0.25)"
            });

            $("#status").text("Mouse left the box!");

        }

    );


    // Double Click Event using .on()
    $("#box").on("dblclick", function () {

        $(this).animate({
            width: "200px",
            height: "200px"
        }, 300);

        $(this).animate({
            width: "180px",
            height: "180px"
        }, 300);

        $("#status").text("Box was double-clicked!");

    });


    // Reset Button
    $("#resetBtn").click(function () {

        $("#box").stop(true, true);

        $("#box").css({
            "background": "linear-gradient(to bottom right, #d98ca3, #c08081)",
            "transform": "scale(1)",
            "width": "180px",
            "height": "180px",
            "box-shadow": "0 8px 20px rgba(128, 0, 64, 0.25)"
        });

        $("#status").text("Reset completed!");

    });

});