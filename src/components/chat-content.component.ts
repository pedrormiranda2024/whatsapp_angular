import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ChatSelectedService } from '../services/chat-selected.service';

@Component({
    selector: 'app-chat-content',
    standalone: true,
    template: `
        <main class="h-full flex flex-col bg-[#efeae2]">

        <!-- Topbar -->
        <div class="h-20 bg-gray-100 border-b border-gray-200 px-6 flex items-center justify-between">

            <div class="flex items-center gap-4">
                <img 
                    [src]="chatSelectedService.selectedUser()?.picture?.large"  class="w-15 h-15 rounded-full object-cover"
                />

                <div>
                    <h2 class="font-semibold text-gray-800">
                        {{ chatSelectedService.selectedUser()?.name?.first }}
                    </h2>

                    <p class="text-sm text-green-500">
                        online
                    </p>
                </div>
            </div>

            <div class="flex items-center gap-6 text-gray-500">
                <button>
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M3.654 1.328a.678.678 0 0 1 .737-.058l10 5.5a.678.678 0 0 1 0 1.16l-10 5.5A.678.678 0 0 1 3 12.84V1.91a.678.678 0 0 1 .654-.582z"/>
                    </svg>
                </button>

                <button>
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4z"/>
                    </svg>
                </button>

                <div class="w-px h-6 bg-gray-300"></div>

                <button>
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.3-4.3"/>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Mensagens -->
        <div class="flex-1 p-8 flex flex-col gap-4">

            <div class="self-end bg-green-200 px-4 py-3 rounded-2xl rounded-br-md shadow max-w-md">
                <p class="text-gray-700">
                    {{ chatSelectedService.selectedUser()?.location?.city }}
-
                    {{ chatSelectedService.selectedUser()?.location?.state }}
                    -
                    {{ chatSelectedService.selectedUser()?.location?.country }}
                </p>

                <span class="text-xs text-gray-500 flex justify-end mt-1">
                    15:39 ✓✓
                </span>
            </div>

            <div class="self-end bg-green-200 px-4 py-3 rounded-2xl rounded-br-md shadow max-w-xs">
                <p class="text-gray-700">
                {{ chatSelectedService.selectedUser()?.location?.street?.name }}, {{ chatSelectedService.selectedUser()?.location?.street?.number }}
                </p>

                <span class="text-xs text-gray-500 flex justify-end mt-1">
                    01:54 ✓✓
                </span>
            </div>

        </div>
    </main>
    `
})
export class ChatContent {
    chatSelectedService = inject(ChatSelectedService);
}