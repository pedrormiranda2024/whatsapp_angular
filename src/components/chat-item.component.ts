import { Component, input } from '@angular/core';
import { User } from '../models/user.model';
import { inject } from '@angular/core';
import { ChatSelectedService } from '../services/chat-selected.service';

@Component({
    selector: 'app-chat-item',
    standalone: true,

    template: `
        <div class="flex items-center gap-4 px-5 py-4 hover:bg-gray-100 cursor-pointer border-b border-gray-100" (click)="selectChat()">

            <img
                [src]="user().picture.large"
                class="w-14 h-14 rounded-full object-cover"
            />

            <div class="flex-1">
                <div class="flex justify-between items-center">

                    <h2 class="font-semibold text-gray-800">
                        {{ user().name.first }}
                    </h2>

                    <span class="text-xs text-gray-400">
                        12:23
                    </span>

                </div>

                <p class="text-sm text-gray-500">
                    {{ user().email }}
                </p>
            </div>

        </div>
    `
})
export class ChatItemComponent {

    user = input.required<User>();

    chatSelectedService = inject(ChatSelectedService);

    selectChat() {
        this.chatSelectedService.selectedUser.set(this.user());
    }

}