import { useEffect, useState } from "react";
import {
    FiCheck,
    FiEdit2,
    FiLoader,
    FiPlus,
    FiSearch,
    FiTrash2,
    FiUsers,
    FiX,
} from "react-icons/fi";

interface User {
    id: string;
    nom: string;
    prenom: string;
}

interface FormData {
    nom: string;
    prenom: string;
}

export default function Todo() {
    const API_URL = "http://localhost:5000/api/users";

    const [users, setUsers] = useState<User[]>([
        {
            id: "1",
            nom: "Johnson",
            prenom: "James",
        },
        {
            id: "2",
            nom: "Martin",
            prenom: "Thomas",
        },
        {
            id: "3",
            nom: "Dupont",
            prenom: "Pierre",
        },
    ]);

    const [formData, setFormData] = useState<FormData>({
        nom: "",
        prenom: "",
    });

    const [editingId, setEditingId] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        getUsers();
    }, []);

    const getUsers = async (): Promise<void> => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(
                    "Impossible de récupérer les utilisateurs."
                );
            }

            const data: User[] = await response.json();

            setUsers(data);
        } catch {
            setError(
                "API indisponible. Les données locales sont affichées."
            );
        } finally {
            setLoading(false);
        }
    };

    const createUser = async (
        data: FormData
    ): Promise<void> => {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(
                "Impossible de créer l'utilisateur."
            );
        }

        const newUser: User = await response.json();

        setUsers((prev) => [...prev, newUser]);
    };

    const updateUser = async (
        id: string,
        data: FormData
    ): Promise<void> => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(
                "Impossible de modifier l'utilisateur."
            );
        }

        const updatedUser: User = await response.json();

        setUsers((prev) =>
            prev.map((user) =>
                user.id === id ? updatedUser : user
            )
        );
    };

    const deleteUser = async (id: string): Promise<void> => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error(
                "Impossible de supprimer l'utilisateur."
            );
        }

        setUsers((prev) =>
            prev.filter((user) => user.id !== id)
        );
    };

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ): void => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const resetForm = (): void => {
        setFormData({
            nom: "",
            prenom: "",
        });

        setEditingId(null);
        setError("");
    };

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ): Promise<void> => {
        event.preventDefault();

        const nom = formData.nom.trim();
        const prenom = formData.prenom.trim();

        if (!nom || !prenom) {
            setError("Veuillez remplir tous les champs.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data = {
                nom,
                prenom,
            };

            if (editingId) {
                await updateUser(editingId, data);
            } else {
                await createUser(data);
            }

            resetForm();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Une erreur est survenue."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (user: User): void => {
        setEditingId(user.id);

        setFormData({
            nom: user.nom,
            prenom: user.prenom,
        });

        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleDelete = async (
        id: string
    ): Promise<void> => {
        const confirmation = window.confirm(
            "Voulez-vous vraiment supprimer cet utilisateur ?"
        );

        if (!confirmation) {
            return;
        }

        try {
            setLoading(true);
            setError("");

            await deleteUser(id);

            if (editingId === id) {
                resetForm();
            }
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Une erreur est survenue."
            );
        } finally {
            setLoading(false);
        }
    };

    const filteredUsers = users.filter((user) => {
        const value = search.toLowerCase();

        return (
            user.nom.toLowerCase().includes(value) ||
            user.prenom.toLowerCase().includes(value) ||
            user.id.toLowerCase().includes(value)
        );
    });

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                            <FiUsers size={26} />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold sm:text-3xl">
                                Gestion des utilisateurs
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                CRUD Nom & Prénom
                            </p>
                        </div>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        <span className="text-sm text-slate-400">
                            Système opérationnel
                        </span>
                    </div>
                </header>

                {error && (
                    <div className="mb-6 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        <span>{error}</span>

                        <button
                            type="button"
                            onClick={() => setError("")}
                            className="rounded-lg p-2 hover:bg-red-500/10"
                        >
                            <FiX size={18} />
                        </button>
                    </div>
                )}

                <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
                    <div className="border-b border-slate-800 px-5 py-5 sm:px-6">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    {editingId
                                        ? "Modifier un utilisateur"
                                        : "Ajouter un utilisateur"}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    {editingId
                                        ? "Modifiez les informations puis enregistrez."
                                        : "Ajoutez un nouvel utilisateur."}
                                </p>
                            </div>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
                                >
                                    <FiX size={16} />
                                    Annuler
                                </button>
                            )}
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="p-5 sm:p-6"
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="nom"
                                    className="mb-2 block text-sm font-medium text-slate-300"
                                >
                                    Nom
                                </label>

                                <input
                                    id="nom"
                                    name="nom"
                                    type="text"
                                    value={formData.nom}
                                    onChange={handleChange}
                                    placeholder="Ex : Johnson"
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="prenom"
                                    className="mb-2 block text-sm font-medium text-slate-300"
                                >
                                    Prénom
                                </label>

                                <input
                                    id="prenom"
                                    name="prenom"
                                    type="text"
                                    value={formData.prenom}
                                    onChange={handleChange}
                                    placeholder="Ex : James"
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                                />
                            </div>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading ? (
                                    <>
                                        <FiLoader
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Chargement...
                                    </>
                                ) : editingId ? (
                                    <>
                                        <FiCheck size={18} />
                                        Enregistrer les modifications
                                    </>
                                ) : (
                                    <>
                                        <FiPlus size={18} />
                                        Ajouter l'utilisateur
                                    </>
                                )}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-300 hover:bg-slate-800"
                                >
                                    Annuler
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
                    <div className="flex flex-col gap-4 border-b border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-lg font-semibold">
                                Liste des utilisateurs
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                {filteredUsers.length} utilisateur
                                {filteredUsers.length > 1
                                    ? "s"
                                    : ""}
                            </p>
                        </div>

                        <div className="relative w-full sm:w-80">
                            <FiSearch
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Rechercher..."
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {filteredUsers.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-slate-500">
                            <FiUsers size={40} />

                            <p>Aucun utilisateur trouvé.</p>

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="text-sm text-blue-400 hover:underline"
                                >
                                    Effacer la recherche
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[700px]">
                                <thead>
                                    <tr className="border-b border-slate-800 bg-slate-950/50">
                                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            ID
                                        </th>

                                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Nom
                                        </th>

                                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Prénom
                                        </th>

                                        <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredUsers.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="border-b border-slate-800 transition hover:bg-slate-800/40"
                                        >
                                            <td className="px-5 py-4">
                                                <span className="rounded-lg bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-400">
                                                    {user.id}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 font-medium text-white">
                                                {user.nom}
                                            </td>

                                            <td className="px-5 py-4 text-slate-300">
                                                {user.prenom}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleEdit(
                                                                user
                                                            )
                                                        }
                                                        title="Modifier"
                                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400 transition hover:bg-blue-500 hover:text-white"
                                                    >
                                                        <FiEdit2
                                                            size={16}
                                                        />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(
                                                                user.id
                                                            )
                                                        }
                                                        title="Supprimer"
                                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 transition hover:bg-red-500 hover:text-white"
                                                    >
                                                        <FiTrash2
                                                            size={16}
                                                        />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                <footer className="py-6 text-center text-xs text-slate-600">
                    CRUD React + TypeScript
                </footer>
            </div>
        </div>
    );
}