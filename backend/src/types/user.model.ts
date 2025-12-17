import { UserRole } from "../../generated/prisma/client";

export class UserModel {
  private _userId: number;
  private _firstName: string | null;
  private _lastName: string;
  private _email: string;
  private _role: UserRole;
  private _isActive: boolean;

  constructor(
    userId: number,
    firstName: string | null,
    lastName: string,
    email: string,
    role: UserRole,
    isActive: boolean
  ) {
    this._userId = userId;
    this._firstName = firstName;
    this._lastName = lastName;

    this._email = email;

    this._role = role;
    this._isActive = isActive;
  }

  public get userId(): number {
    return this._userId;
  }

  public get firstName(): string | null {
    return this._firstName;
  }

  public get lastName(): string {
    return this._lastName;
  }

  public get email(): string {
    return this._email;
  }

  public get role(): UserRole {
    return this._role;
  }

  public get isActive(): boolean {
    return this._isActive;
  }

  public set email(newEmail: string) {
    if (!newEmail || !newEmail.includes("@")) {
      throw new Error("Không đúng định dạng Email");
    }

    this._email = newEmail.trim().toLowerCase();
  }

  public set firstName(newFirstName: string | null) {
    this._firstName = newFirstName ? newFirstName.trim() : null;
  }

  public set lastName(newLastName: string) {
    if (!newLastName) {
        throw new Error("Tên không được để trống");
    }

    this._lastName = newLastName.trim();
  }

  // Chuyển về trạng thái InActive
  public markAsInactive(): void {
    this._isActive = false;
  }

  // Cho lên làm Admin
  public promoteToAdmin(): void {
    this._role = UserRole.ADMIN;
  }
}
