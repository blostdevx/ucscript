import LoginForm from '../LoginForm';

export default function LoginFormExample() {
  const handleLogin = (password: string) => {
    console.log('Login attempted with password:', password);
  };

  return (
    <LoginForm 
      onLogin={handleLogin}
      error=""
      isLoading={false}
    />
  );
}