<script lang="ts">
	import SectionHeader from './SectionHeader.svelte';
</script>

<section id="about" class="scroll-mt-16 border-b border-[var(--border-subtle)] py-8 sm:py-10">
	<SectionHeader title="About" accent="terracotta" />

	<div class="glass-card space-y-4 rounded-3xl p-5 sm:p-7">
		<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
			I am a final-year Data Science and Engineering undergraduate at IIT Palakkad and an incoming
			Data Engineer at Texas Instruments, where I previously interned on the Data and Agentic
			Platforms Team working on large-scale Spark pipelines, Apache Iceberg table maintenance, and
			Kafka alerting.
		</p>

		<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
			My engineering work spans agentic AI orchestration, distributed backend services, compilers,
			and systems programming across Python, C++, C#, OCaml, and Go. Recent builds include an
			end-to-end campus academic portal for IIT Palakkad (OELP Management System), a multi-agent
			voice interview simulator over MCP, a binary TCP/UDP networking subsystem, a Tiger-to-MIPS
			compiler, and a custom browser engine.
		</p>

		<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
			Outside coursework and research, I lead Yet Another Coding Club (YACC) at IIT Palakkad,
			organizing technical sessions, algorithmic contests, and hackathons for the student developer
			community.
		</p>
	</div>
</section>
