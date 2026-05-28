import { Component, inject } from '@angular/core';
import { ChatItemComponent } from './chat-item.component';
import { UserService } from '../services/user.service';

@Component({
    selector: 'app-chat-box',
    standalone: true,
    imports: [ChatItemComponent],

    template: `
        <!-- Busca -->
        <div class="px-4 pb-4">
            <input
                type="text"
                placeholder="Procurar uma conversa"
                class="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none text-gray-600 placeholder-gray-400"
            />
        </div>

        <!-- Arquivadas -->
        <div class="flex items-center justify-between px-5 py-3 text-gray-700 font-medium">
            <div class="flex items-center gap-3">
                <span>📁</span>
                <span>Arquivadas</span>
            </div>

            <span class="text-emerald-500">4</span>
        </div>

        <!-- Lista -->
        <div class="overflow-y-auto flex-1">

            @for(user of userService.users(); track user.email) {

                <app-chat-item [user]="user" />

            }

        </div>
    `
})
export class ChatBox {

    userService = inject(UserService);

    constructor() {
        this.userService.loadUsers();
    }

}