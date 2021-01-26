<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

// Phone validation
function check_phone($phone)
{
	if(preg_match_all("/^\+?[0-9\(\)\-\s]{10,16}$/", $phone))
	{
		return true;
	}
	else
	{
		return false;
	}
}

//E-mail validation
function check_email($email){
    if(preg_match("/^[_a-z0-9-]+(\.[_a-z0-9-]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,3})$/", $email))
    {
        return true;
    }
    else
    {
        return false;
    }
}

class ContactController extends Controller
{
	/**
	 * Create a new controller instance.
	 *
	 * @return void
	 */

	public function __construct()
	{
		//
	}

	public function index(Request $request)
	{
		$name = $request->input('name');
		$phone = $request->input('phone');
		$square = $request->input('square');
		$messageForm = $request->input('message');

		if($name == '' or strlen($name) > 30)
		{
			return array('info' => 'error', 'msg' => "Пожалуйста, введите корректное имя");
		}
		else if(($phone != 'Subscribe') && ($phone == '' || !check_phone($phone)))
		{
			return array('info' => 'error', 'msg' => "Пожалуйста, введите корректный номер телефона");
		}
		else if($phone == 'Subscribe' && !check_email($messageForm))
		{
			return array('info' => 'error', 'msg' => "Пожалуйста, введите корректный e-mail");
		}
		else if(strlen($square) > 6)
		{
			return array('info' => 'error', 'msg' => "Пожалуйста, введите корректную площадь помещения");
		}
		else if(strlen($messageForm) > 200)
		{
			return array('info' => 'error', 'msg' => "Превышен лимит символов для комментария");
		}
		else
		{
			// Telegram sending
			$apiToken = "1199958142:AAGlLdonAZEAGygdlk7S6qq2mzZoEp8T9TA";
			$data = [
			'chat_id' => '-1001142762922',
			'parse_mode' => 'html',
			'text' => ''
			];

			if ($phone != 'Subscribe') 
			{
				$data['text'] =
				'<b>Заявка</b>'."\n".
				'Имя: '.$name."\n".
				'Телефон: '.$phone."\n".
				'Площадь помещения: '.$square."\n".
				'Комментарий: '.$messageForm;
			}
			else
			{
				$data['text'] =
				'<b>Подписка</b>'."\n".
				'E-mail: '.$messageForm;
			}

			$response = file_get_contents("https://api.telegram.org/bot$apiToken/sendMessage?" . http_build_query($data));

			if ($response)
			{
				if (json_decode($response)->ok == true)
				{
					return array('info' => 'success', 'msg' => "Ваша заявка принята, мы свяжемся с Вами в ближайшее время");
				}
				else
				{
					return array('info' => 'error', 'msg' => "Ошибка соединения с сервером");
				}
			}
			else
			{
				return array('info' => 'error', 'msg' => "Ошибка соединения с сервером..");
			}
		}
	}
}
