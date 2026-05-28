import { Component } from '@angular/core';

@Component({
    selector: 'app-header-content',
    standalone: true,
    template: ` 
        <div class="flex items-center justify-between p-5">
            <h1 class="text-3xl font-bold text-gray-800">
                Conversas
            </h1>
            <div class="flex items-center gap-4 text-gray-500"> 
            <button>
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M15.502 1.94a.5.5 0 0 1 0 .706l-1.793 1.793-2.121-2.122 1.793-1.793a.5.5 0 0 1 .707 0l1.414 1.414z"/>
                        <path d="M1 13.5V16h2.5l8.373-8.373-2.121-2.122L1 13.5z"/>
                    </svg>
                </button> 

                <button class="text-2xl">
                    ⋯
                </button>
            </div>
        </div>

    `
})

export class HeaderContent {}