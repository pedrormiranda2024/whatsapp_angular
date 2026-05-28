
import { Component } from '@angular/core';
import { HeaderContent } from '../components/header-content.component';
import { SideMenu } from '../components/side-menu.component';
import { ChatBox } from '../components/chat-box.component';
import { ChatContent } from '../components/chat-content.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderContent, SideMenu, ChatBox, ChatContent],
  template: `
  <main class="h-screen overflow-hidden">
    
    <div class="flex h-full bg-gray-200">

      <app-side-menu></app-side-menu>

      <section class="w-[420px] bg-white border-r border-gray-200 flex flex-col h-full">
        <app-header-content></app-header-content>

        <div class="flex-1 overflow-y-auto">
          <app-chat-box></app-chat-box>
        </div>
      </section>

      <div class="flex-1 h-full">
        <app-chat-content></app-chat-content>
      </div>

    </div>

  </main>
`
})
export class App {}
