$(function(){
    $(".nav>ul>li").mouseover(function(){
        $(".nav>ul>li>ul").show();
    });
    $(".nav>ul>li").mouseleave(function(){
        $(".nav>ul>li>ul").hide();
    });

    // 슬라이드
    $(".slideList").children("div:gt(0)").hide();

    let current = 0;

    setInterval(function(){
        let next = (current+1)%3;

        $(".slideList").find("div").eq(current).fadeOut();
        $(".slideList").find("div").eq(next).fadeIn();

        current = next;
    }, 3000);

    let tabBtn = $(".tab_btn>ul>li");
    let tabCont = $(".tab_cont>div");

    tabCont.hide().eq(0).show();

    tabBtn.click(function(e){
        e.preventDefault();
        let target = $(this);
        let index = target.index();

        tabBtn.removeClass("active");
        target.addClass("active");
        tabCont.css("display", "none");
        tabCont.eq(index).css("display", "block");
    });
});