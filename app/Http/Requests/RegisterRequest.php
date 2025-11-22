<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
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
            'email' => 'required|email|unique:user_login,email',
            'password' => 'required|string|min:6',
            'isChecked' => 'required|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'email.required' => 'Email is required!',
            'email.unique' => 'Email đã tồn tại!',
            'password.string'    => 'password must be a string!',
            'password.min'       => 'password quá ngắn!',
            'isChecked.required'  => 'isChecked is required!',
            'isChecked.boolean' => 'isChecked phải là true/false!',
        ];
    }
}
