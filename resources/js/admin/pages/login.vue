<template>
    <link rel="icon" type="image/png" href="../../../assets/login/images/icons/favicon.ico"/>
    <div class="limiter">
		<div class="container-login100"  :style="backgroundImageStyle">
			<div class="wrap-login100 p-t-30 p-b-50">
				<span class="login100-form-title p-b-41">
					Account Login
				</span>
				<form class="login100-form validate-form p-b-33 p-t-5">

					<div class="wrap-input100 validate-input" data-validate = "Enter username">
						<input class="input100" type="text" name="username" placeholder="User name">
						<span class="focus-input100" data-placeholder="&#xe82a;"></span>
					</div>

					<div class="wrap-input100 validate-input" data-validate="Enter password">
						<input class="input100" type="password" name="pass" placeholder="Password">
						<span class="focus-input100" data-placeholder="&#xe80f;"></span>
					</div>

					<div class="container-login100-form-btn m-t-32">
						<button class="login100-form-btn">
							Login
						</button>
					</div>

				</form>
			</div>
		</div>
	</div>
	<div id="dropDownSelect1"></div>
</template>
<style>
@import '../../../assets/login/vendor/bootstrap/css/bootstrap.min.css';
@import '../../../assets/login/fonts/font-awesome-4.7.0/css/font-awesome.min.css';
@import '../../../assets/login/fonts/Linearicons-Free-v1.0.0/icon-font.min.css';
@import '../../../assets/login/css/util.css';
@import '../../../assets/login/css/main.css';
</style>

<script>
import myBackgroundImage from '@/../assets/login/images/bg-01.jpg';
import '../../../assets/login/vendor/jquery/jquery-3.2.1.min.js'
import '../../../assets/login/js/main.js'
import '../../../assets/login/vendor/bootstrap/js/bootstrap.min.js'

export default {
    data() {
        return {
            backgroundImage: myBackgroundImage,
        };
        
    },
     computed: {
        backgroundImageStyle() {
            return {
                backgroundImage: `url(${this.backgroundImage})`
            };
        },
    },
}
</script>