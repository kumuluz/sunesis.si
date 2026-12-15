---
layout: post
title: 'Sunesis develops the next generation of cyber protection for critical digital infrastructure with MIRAGE'
date: 2026-10-01
author: ezupancic
language: en
translationKey: citadel-mirage
categories: [Research & Innovation, Cloud-native & DevOps]
tags: [CITADEL, MIRAGE, Kubernetes, Moving Target Defense, cybersecurity]
---

How can we keep changing the environment an application runs in without users noticing? At Sunesis, we are developing this form of protection for Kubernetes through MIRAGE, part of CITADEL.

<!--more-->

![A protective dome covers a hospital, power generation facilities and telecommunications networks connected through cloud infrastructure in Europe.](/images/insights/citadel-mirage-moving-target-defense/mirage.webp)

## When time works in the attacker’s favour

Critical infrastructure operators depend on predictable service. Hospitals need reliable access to patient data, and power grid operators need an uninterrupted view of the grid. But does the environment running those services have to stay the same?

When a runtime environment stays unchanged for long periods, information an attacker has gathered about it remains useful for longer. With **MIRAGE – Moving Target Defense for Mission-Critical Digital Infrastructure**, we aim to reduce that advantage. The service should remain predictable for users while the underlying infrastructure becomes a moving target for attackers.

## Moving Target Defense: from static to dynamic protection

With _Moving Target Defense_ (MTD), a system deliberately changes its configuration over time. This changes its attack surface, too. Information about the previous state becomes outdated sooner, narrowing the window in which an attacker could use it.

![At three points in time, application instances stay in the same positions in the top row but move in the bottom row. The service endpoint stays the same in both cases.](/images/insights/citadel-mirage-moving-target-defense/mtd-en.png)

_The same service at three points in time. The coloured hexagons represent active application instances that users reach through a stable service endpoint._

Changing a configuration does not fix a vulnerability on its own. Dynamic protection complements regular software updates, access controls and security monitoring.

## Kubernetes as the foundation for dynamic cyber defence

When building applications on Kubernetes, we already take advantage of the fact that a service can outlive any individual container by a considerable margin. As demand grows, Kubernetes can start additional application instances. During an upgrade, it can gradually replace old instances with new ones. In both cases, clients continue to use the same service address.

**With MIRAGE, we will put this property of cloud architectures to work as an active security mechanism.** Our Kubernetes-native solution will build on the platform’s declarative model. In this model, we describe the desired state of the system, and controllers continually compare the actual state with the desired state and reconcile the differences.

What does this mean in practice? Consider a microservice that is processing a request. A replacement instance may have started but may not yet have connected to the database, leaving it unable to handle traffic. Meanwhile, the original instance needs to finish processing the request before we can safely shut it down. For stateful services, we also need to preserve data consistency.

With dozens of interdependent microservices, a delay in one service can affect an entire business process. We will therefore plan changes around service dependencies, readiness to handle traffic and available capacity. At Sunesis, we will draw on our experience building the **Kumuluz** platform and distributed information systems.

## Testing MIRAGE in European critical infrastructure

We will demonstrate and test MIRAGE in an operational critical infrastructure environment. We want to assess how effectively we can change the attack surface and how those changes affect response times, service availability and the successful completion of business processes.

The project addresses resilience concerns reflected in the EU’s Critical Entities Resilience Directive (**CER**), the **NIS2** Directive on cybersecurity and the Digital Operational Resilience Act (**DORA**) for the financial sector.

Our goal is to make dynamic protection as integral to the cloud platform as autoscaling and self-healing are today.

![CITADEL – Co-funded by the European Union. Views and opinions expressed are those of the authors only and do not necessarily reflect those of the European Union or the European Innovation Council and SMEs Executive Agency (EISMEA). Neither the European Union nor the granting authority can be held responsible for them.](/images/insights/citadel-mirage-moving-target-defense/citadel-eu.png)
