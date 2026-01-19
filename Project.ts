interface user {
    id: number;
    username: string;
    email: string;
}
class UserAccount {
    private user: user;
    constructor(user: user) {
        this.user = user;
    }
    getProfile(): void {
        console.log("ID:", this.user.id);
        console.log("Username:", this.user.username);
        console.log("Email:", this.user.email);
    }
}
const user1 = new UserAccount({
    id: 1, 
    username: "aryaputra", 
    email: "aryaputra@example.com" 
});
user1.getProfile();