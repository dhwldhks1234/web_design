$(function(){

    //slide
    setInterval(function(){
        $(".slide ul").animate({marginLeft: '-1200'}, 1000, function(){
            $(".slide li:first").appendTo($(".slide ul"));
            $(".slide ul").css({marginLeft:0});
        });
    }, 2000);
});