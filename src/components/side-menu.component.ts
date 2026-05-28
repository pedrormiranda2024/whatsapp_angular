import { Component } from '@angular/core';

@Component({
    selector: 'app-side-menu',
    standalone: true,
    template: `
        <aside class="w-20 h-full bg-white flex flex-col items-center justify-between py-6 border-r border-gray-200">
        <div class="flex flex-col items-center gap-8">
            <button class="text-emerald-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M2 2.5A1.5 1.5 0 0 1 3.5 1h9A1.5 1.5 0 0 1 14 2.5v7A1.5 1.5 0 0 1 12.5 11H4.414L2 13.414V2.5z"/>
                </svg>
            </button>

            <button class="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M3.654 1.328a.678.678 0 0 1 .737-.058l10 5.5a.678.678 0 0 1 0 1.16l-10 5.5A.678.678 0 0 1 3 12.84V1.91a.678.678 0 0 1 .654-.582z"/>
                </svg>
            </button>

            <button class="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                </svg>
            </button>
        </div>

        <div class="flex flex-col items-center gap-6">
            <button class="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>
                    <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0z"/>
                </svg>
            </button>

            <img 
                src="https://i.pravatar.cc/40" 
                class="w-10 h-10 rounded-full object-cover"
            />
        </div>
    </aside>
    `
})

export class SideMenu {}