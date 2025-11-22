<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'email' => 'required|email',
            'password' => 'required|string|min:6',
            'isChecked' => 'required|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'email.required' => 'Email is required!',
            'password.string'    => 'password must be a string!',
            'password.min'       => 'Sai mật khẩu',
            'isChecked.required'  => 'isChecked is required!',
            'isChecked.boolean' => 'isChecked phải là true/false!',
        ];
    }
}
