import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-center p-2">Login Page</h1>
      <div className="flex justify-center">
        <form className="p-2 flex flex-col justify-items-center max-w-3xs">
          <div>
            <Label htmlFor="email">E-mail:</Label>
            <Input id="email" />
          </div>
          <div className="pt-2">
            <Label htmlFor="senha">Senha:</Label>
            <Input id="senha" type="password" />
          </div>
          <div className="pt-2">
            <Button className="bg-blue-500 text-white">Login</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
