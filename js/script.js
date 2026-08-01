
// スライダー --------------------------------------
const mySwiper = new Swiper('.swiper-container', {
	loop: false,
	slidesPerView: 'auto',
	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},
	pagination: {
		el: '.swiper-pagination',
		type: 'bullets',
		clickable: true,
	}
});

// Q & A の Open/Close -----------------------------
$(".faqs__q").on("click", function(){
	$(this).toggleClass("is-open");
	$(this).next().toggleClass("is-open");
});

// Topへ戻るボタン ---------------------------------
$(window).on("scroll", function() {
	if($(this).scrollTop() > 500) {
		$('.footer__page-top').fadeIn(500);
	} else {
		$('.footer__page-top').fadeOut(500);
	}
});

// ドロワーメニュー --------------------------------
$(".js-drawer").on("click", function(e){
	e.preventDefault();
	let targetClass = $(this).attr("data-target");
	$("." + targetClass).toggleClass("is-checked");
	return false;
});


// スムーススクロール ------------------------------
$('a[href^="#"]').click(function() {
	let header = $(".header").innerHeight();
	let speed = 300;
	let id = $(this).attr("href");
	let target = $("#" == id ? "html" : id);
	let position = $(target).offset().top - header;
	if ("fixed" !== $(".header").css("position")) {
		position = $(target).offset().top;
	}
	if (0 > position) {
		position = 0;
	}
	$("html, body").animate({
			scrollTop: position
		},
		speed
	);
	return false;
});

// formの入力確認 ---------------------------------
let $submit = $('#js-submit')
$('#js-form select, #js-form input, #js-form textarea').on('change', function() {
	if(
		$('#qa_type').val() !== "" &&
		$('#js-form input[type="text"]').val() !== "" &&
		$('#js-form input[type="kana"]').val() !== "" &&
		$('#js-form input[type="email"]').val() !== "" &&
		$('#js-form input[name="entry.1979973107"]').prop('checked') === true &&
		$('#textarea').val() !== ""
	) {
		$submit.prop('disabled', false);
	} else {
		$submit.prop('disabled', true);
	}
});


// google form に送信 ----------------------------
(function() {
	//セレクトボックスが切り替わったら発動
	$('select').change(function() {
		var qa_type = $("select#qa_type").val();
		// alert(qa_type);
		$("input.qa_type").val(qa_type);
	});
})();

let $form = $('#js-form')
$form.submit(function (e) {
	$.ajax({
		url: $form.attr('action'),
		data: $form.serialize(),
		type: "POST",
		dataType: "xml",
		statusCode: {
			0: function () {
				// 送信に成功したときの処理
				$form.slideUp();
				$('#js-success').slideDown();
			},
			
			200: function () {
				// 送信に失敗したときの処理
				$form.slideUp();
				$('#js-error').slideDown();
				
			}
		}
	});
	
	return false;
});



// // ドロワーメニュー
// $(".js-drawer").on("click", function(e){
// 	e.preventDefault();
// 	let targetClass = $(this).attr("data-target");
// 	$("." + targetClass).toggleClass("is-checked");
// 	return false;
// });

// // ドロワーメニュー(遷移あり)
// $(".js-drawer2").on("click", function(){
// 	let targetClass = $(this).attr("data-target");
// 	$("." + targetClass).toggleClass("is-checked");
// });




// // google form
// let $form = $('#js-form')
// $form.submit(function (e) {
// 	$.ajax({
// 		url: $form.attr('action'),
// 		data: $form.serialize(),
// 		type: "POST",
// 		dataType: "xml",
// 		statusCode: {
// 			0: function () {
// 				// 送信に成功したときの処理
// 				$form.slideUp();
// 				$('#js-success').slideDown();
// 			},
			
// 			200: function () {
// 				// 送信に失敗したときの処理
// 				$form.slideUp();
// 				$('#js-error').slideDown();
				
// 			}
// 		}
// 	});
	
// 	return false;
// });


// // formの入力確認
// let $submit = $('#js-submit')
// $('#js-form input, #js-form textarea').on('change', function() {
// 	if(
// 		$('#js-form input[type="text"]').val() !== "" &&
// 		$('#js-form input[type="email"]').val() !== "" &&
// 		$('#js-form input[name="entry.1039425563"]').prop('checked') === true
// 	) {
// 		$submit.prop('disabled', false);
// 		$submit.addClass('-active');
// 	} else {
// 		$submit.prop('disabled', true);
// 		$submit.removeClass('-active');
// 	}
// });