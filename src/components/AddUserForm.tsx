
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { User, mockUsers } from '@/utils/mockUsers';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { toast } from "sonner"

// Clé de stockage pour localStorage
const STORAGE_KEY = 'savedUsers';

// Schéma de validation amélioré
const formSchema = z.object({
  fullName: z.string().min(3, {
    message: "Le nom doit contenir au moins 3 caractères",
  }),
  email: z.string().email({
    message: "Email invalide",
  }),
  password: z.string().min(6, {
    message: "Le mot de passe doit contenir au moins 6 caractères",
  }).refine((val) => /[A-Z]/.test(val), {
    message: "Le mot de passe doit contenir au moins une lettre majuscule",
  }).refine((val) => /\d/.test(val), {
    message: "Le mot de passe doit contenir au moins un chiffre",
  }),
  role: z.enum(["user", "admin", "supervisor"], {
    required_error: "Veuillez sélectionner un rôle",
  }),
  department: z.string().optional(),
  isActive: z.boolean().default(true),
  sendWelcomeEmail: z.boolean().default(true),
})

const AddUserForm = () => {
  const { toast: uiToast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Charger les utilisateurs depuis localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem(STORAGE_KEY);
    if (savedUsers) {
      try {
        const parsedUsers = JSON.parse(savedUsers).map((user: any) => ({
          ...user,
          createdAt: user.createdAt ? new Date(user.createdAt) : undefined
        }));
        setUsers(parsedUsers);
      } catch (error) {
        console.error('Error loading users:', error);
        setUsers(mockUsers);
      }
    } else {
      setUsers(mockUsers);
    }
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      role: "user",
      department: "",
      isActive: true,
      sendWelcomeEmail: true,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    // Simuler un délai de traitement
    setTimeout(() => {
      // Vérifier si l'email existe déjà
      if (users.some(user => user.email === values.email)) {
        uiToast({
          title: "Erreur",
          description: "Un utilisateur avec cet email existe déjà",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }

      // Créer un nouvel utilisateur avec les champs supplémentaires
      const newUser: User = {
        id: `user${Date.now()}`,
        fullName: values.fullName,
        email: values.email,
        password: values.password, // Dans une vraie application, il faudrait hasher le mot de passe
        role: values.role,
        department: values.department || "Non spécifié",
        isActive: values.isActive,
        createdAt: new Date(),
      };

      // Ajouter l'utilisateur à la liste et persister dans localStorage
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));

      // Notification toast réussie
      toast.success("Utilisateur ajouté", {
        description: `${values.fullName} a été ajouté avec succès.`,
      });
      
      if (values.sendWelcomeEmail) {
        toast.info("Email de bienvenue envoyé", {
          description: `Un email de bienvenue a été envoyé à ${values.email}`,
        });
      }

      form.reset();
      setIsSubmitting(false);
    }, 800);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ajouter un utilisateur</CardTitle>
        <CardDescription>Créer un nouvel accès utilisateur au système</CardDescription>
      </CardHeader>
      
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom complet</FormLabel>
                    <FormControl>
                      <Input placeholder="Jean Dupont" {...field} />
                    </FormControl>
                    <FormDescription>
                      Entrez le nom complet de l'utilisateur
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="jean.dupont@example.com" {...field} />
                    </FormControl>
                    <FormDescription>
                      L'email servira d'identifiant de connexion
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mot de passe</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="******" {...field} />
                    </FormControl>
                    <FormDescription>
                      Minimum 6 caractères, avec au moins 1 majuscule et 1 chiffre
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rôle</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un rôle" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="user">Utilisateur</SelectItem>
                        <SelectItem value="admin">Administrateur</SelectItem>
                        <SelectItem value="supervisor">Superviseur</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Le rôle détermine les permissions de l'utilisateur
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="department"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Département</FormLabel>
                    <FormControl>
                      <Input placeholder="IT, RH, Marketing..." {...field} />
                    </FormControl>
                    <FormDescription>
                      Optionnel - Le département de l'utilisateur
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Compte actif</FormLabel>
                        <FormDescription>
                          L'utilisateur pourra se connecter immédiatement
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="sendWelcomeEmail"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Envoyer email de bienvenue</FormLabel>
                        <FormDescription>
                          Un email avec les informations de connexion sera envoyé
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            </div>
            
            <CardFooter className="flex justify-between px-0">
              <Button type="button" variant="outline" onClick={() => form.reset()}>
                Réinitialiser
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Traitement...
                  </>
                ) : "Ajouter l'utilisateur"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default AddUserForm;
