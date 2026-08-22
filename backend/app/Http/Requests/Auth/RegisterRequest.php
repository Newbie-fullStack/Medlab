<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $phone = $this->phone ?? '';
        $phone = preg_replace('/[^0-9]/', '', $phone);
        if (!str_starts_with($phone, '212')) {
            $phone = str_starts_with($phone, '0') ? '212' . substr($phone, 1) : '212' . $phone;
        }
        $this->merge(['phone' => '+' . $phone]);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'email' => ['required', 'email', 'unique:users,email'],
            'phone' => ['required', 'string', 'unique:users,phone', 'regex:/^\+212[5-7][0-9]{8}$/'],
            'cin' => ['nullable', 'string', 'regex:/^[A-Z]{1,2}[0-9]{6}$/', 'unique:users,cin'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'dob' => ['nullable', 'date', 'before:today'],
            'gender' => ['nullable', 'in:male,female'],
            'address' => ['nullable', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:100'],
            'locale' => ['nullable', 'in:fr,ar,en'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Le nom est requis',
            'name.min' => 'Le nom doit contenir au moins 2 caractères',
            'email.required' => 'L\'email est requis',
            'email.email' => 'L\'email doit être valide',
            'email.unique' => 'Cet email est déjà utilisé',
            'phone.required' => 'Le téléphone est requis',
            'phone.unique' => 'Ce numéro de téléphone est déjà utilisé',
            'phone.regex' => 'Le numéro de téléphone doit être un numéro marocain valide',
            'cin.regex' => 'Le CIN doit être au format valide (ex: AB123456)',
            'cin.unique' => 'Ce CIN est déjà utilisé',
            'password.required' => 'Le mot de passe est requis',
            'password.min' => 'Le mot de passe doit contenir au moins 8 caractères',
            'password.confirmed' => 'Les mots de passe ne correspondent pas',
        ];
    }
}
