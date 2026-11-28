$(document).ready(function(){

    // Fade effect
    $("#fadeBtn").click(function(){
        $(".box").fadeToggle();
    });

    // Slide toggle effect
    $("#toggleBtn").click(function(){
        $(".panel").slideToggle();
    });

});