---
title: Bunya Slurm Accounting Group Management SOP
---

## Document Control

| Field | Value |
|---------|---------|
| Document Title | Bunya Slurm Accounting Group Management SOP |
| Document Type | Standard Operating Procedure (SOP) |
| Document Owner | Research Computing Centre (RCC) |
| Applies To | Slurm Accounting Group Owners, Slurm Accounting Group Administrators, Bunya Users, RCC Staff |
| Effective Date | November 2026 |
| Current Version | 1.0 |
| Review Frequency | As Required |
| Approval Authority | Research Computing Centre (RCC) |
| Classification | Operational Governance |

---

## 1. Purpose

### 1.1 Objective

This SOP defines the governance, creation, administration, review, and retirement of Bunya Slurm Accounting Groups within The University of Queensland (UQ) Research Computing Centre (RCC) High Performance Computing (HPC) environment.

Slurm Accounting Groups provide the operational mechanism for tracking, reporting, and managing the consumption of Bunya HPC resources by research groups, organisational units, centres, institutes, and approved external organisations.

#### Objectives

- Ensure appropriate governance of Bunya resource usage.
- Establish clear accountability for HPC resource consumption.
- Provide a consistent process for creating and managing Accounting Groups.
- Support accurate reporting, auditing, and operational oversight.
- Ensure all Bunya users are appropriately affiliated with approved research activities.
- Enable RCC to maintain efficient allocation and management of HPC services.

---

## 2. Scope

### 2.1 Applicability

This SOP applies to:

- Slurm Accounting Group Owners
- Slurm Accounting Group Administrators
- Bunya Users
- Research Supervisors
- Research Group Leaders
- Institute and Centre Directors
- School and Faculty Representatives
- Approved Customer Organisations
- RCC Operational Staff

### 2.2 Exclusions

This SOP does not:

- Govern HPC allocation policies.
- Approve research projects.
- Replace UQ research governance requirements.
- Replace Bunya Conditions of Access.
- Govern User Data Space management.
- Govern software installation procedures.

---

## 3. Definitions

| Term | Definition |
|--------|--------|
| UQ | The University of Queensland |
| RCC | Research Computing Centre |
| Bunya | University of Queensland High Performance Computing Environment |
| User | Approved user of Bunya services |
| Slurm Accounting Group | Approved slurm accounting entity within Bunya used for resource tracking and reporting |
| Slurm Accounting Group Owner | Individual accountable for governance and oversight of a Slurm Accounting Group |
| Slurm Accounting Group Administrator | Delegated administrator authorised to manage group membership |
| Slurm Accounting String | Slurm account identifier associated with a Slurm Accounting Group |
| Slurm | Workload management and job scheduling system used by Bunya |
| Management Portal | QRIScloud portal used to administer Accounting Groups |
| Approved Customer | Organisation approved by UQ to access Bunya services |
| HPC | High Performance Computing |

#### Additional Definitions

**Membership Endorsement**

The process whereby a Slurm Accounting Group Owner or Administrator confirms that a user is known to the group and requires access for legitimate research purposes.

**Resource Consumption**

Any compute, storage, scheduling, software, or infrastructure usage attributable to Bunya users.

---

## 4. Principles

### 4.1 Accountability

Every Bunya user must belong to an approved Slurm Accounting Group.

### 4.2 Legitimate Research Use

Slurm Accounting Groups may only be used to support legitimate research, training, and approved institutional activities.

### 4.3 Responsible Stewardship

Slurm Accounting Group Owners are accountable for ensuring resources allocated under their group are used appropriately.

### 4.4 Auditable Operations

All Slurm Accounting Group activities must be traceable, reviewable, and auditable by RCC.

---

## 5. Roles and Responsibilities

### 5.1 Slurm Accounting Group Owner

Slurm Accounting Group Owners are responsible for:

- Providing governance of the Slurm Accounting Group.
- Endorsing membership requests.
- Ensuring resource use aligns with approved purposes.
- Removing users who no longer require access.
- Maintaining currency of group information.
- Reviewing membership periodically.
- Appointing Administrators where appropriate.
- Ensuring compliance with RCC policies.

#### Eligibility Requirements

Slurm Accounting Group Owners must:

- Be full-time employed paid staff.
- Be employed by UQ or an Approved Customer.
- Hold an independent role within the organisation.
- Have authority over the research activity represented by the group.

The following are not eligible:

- Adjunct staff.
- Emeritus academics.
- Honorary appointments.
- Students.
- Temporary affiliates without organisational authority.

Postdoctoral researchers are generally not eligible.

---

### 5.2 Slurm Accounting Group Administrator

Slurm Accounting Group Administrators are responsible for:

- Managing membership records.
- Adding and removing members.
- Assisting owners with operational management.
- Maintaining current user information.
- Supporting periodic reviews.

---

### 5.3 Bunya Users

Users are responsible for:

- Notifying Slurm Accounting Group Owners of affiliation changes.
- Using Bunya resources only for authorised activities.
- Being a member of only one Bunya Slurm Accounting Group

---

### 5.4 RCC Responsibilities

RCC is responsible for:

- Governance oversight.
- Slurm Accounting Group provisioning.
- Operational management.
- Policy compliance activities.
- Reporting capability.
- User support.
- Audit and review activities.
- Suspension or retirement of non-compliant groups.

---

## 6. Policy Requirements

### 6.1 General Requirements

Requirements include:

- Every Bunya user must belong to a Slurm Accounting Group.
- Every job submission must use a valid Slurm Accounting String.
- Slurm Accounting Groups must have at least one Owner.
- Slurm Accounting Groups must support legitimate research requirements.
- Membership must remain accurate and current.

---

### 6.2 Slurm Accounting Group Design Requirements

Slurm Accounting Groups should:

- Represent genuine research organisations.
- Support reporting requirements.
- Support multiple researchers where practical.

#### Preferred Structures

Examples include:

- Universities and Research Institutions
- Organisational Units such as Schools and Institutes
- Research Centres
- Research Themes
- Research Schemes

#### Restrictions

Slurm Accounting Groups should not normally be created:

- For individual users.
- For research groups
- For research projects
- Without an approved owner.

RCC may encourage consolidation where group size is insufficient.

---

## 7. Procedures

### 7.1 Slurm Accounting Group Creation

#### Step 1 – Request Submission

A request is submitted to RCC including:

- Proposed Group Name
- Purpose
- Organisational Affiliation
- Proposed Owner
- Expected Membership

#### Step 2 – Eligibility Assessment

RCC assesses:

- Research legitimacy
- Organisational suitability
- Ownership eligibility
- Reporting requirements
- Proposed Owner has Management Portal Account

#### Step 3 – Approval

RCC approves or rejects the request.

#### Step 4 – Provisioning

RCC creates:

- Accounting Group
- Associated Accounting String
- Management Portal records

#### Step 5 – Owner Registration

Owners are granted access to the Slurm Accounting Group in the Management Portal.

---

### 7.2 Membership Management

#### Adding Users

Owners and Administrators may:

1. Log into the Management Portal.
2. Locate the Slurm Accounting Group.
3. Invite the user.
4. Confirm the user's request for access to the Slurm Accounting Group.

Adding a user confirms the Owner or Administrator:

- Knows the user.
- Supports the user's research access requirements.
- Accepts responsibility for that user's resource utilisation.

#### User Synchronisation

Membership changes may take up to one hour before becoming available in Slurm.

#### Removing Users

Users must be removed when:

- Employment ends.
- Enrolment ends.
- Research affiliation ceases.
- Resource use is no longer required.
- Access conditions are breached.

---

### 7.3 Slurm Accounting String Usage

Every Slurm job submitted on Bunya must specify an approved Slurm Accounting String.

Example:

```bash
sbatch --account=a_groupname jobscript.sh
```

Users can determine available Accounting Strings using:

```bash
groups
```

Accounting Strings begin with:

```text
a_
```

---

## 8. Access Management

### 8.1 Access Principles

Access must be:

- Authorised
- Appropriate
- Necessary
- Controlled
- Auditable

### 8.2 Owner Access

Owners require:

- Approved Slurm Accounting Group association
- Management Portal account

Failure to activate or maintain portal access may result in administrative review.

### 8.3 Access Reviews

Owners should review memberships at least annually and when material organisational changes occur.

### 8.4 Access Removal

RCC may remove or suspend access where:

- Governance requirements are not met.
- Owners cannot be identified.
- Portal administration is absent.
- Policy violations occur.

---

## 9. Operational Requirements

### 9.1 User Obligations

Users must:

- Use correct Slurm Accounting Strings.
- Maintain legitimate research usage.
- Follow UQ and RCC policies.
- Follow Bunya Conditions of Access.

### 9.2 Owner Obligations

Owners must:

- Maintain governance oversight.
- Review membership regularly.
- Remove inactive users.
- Respond to RCC requests.
- Ensure accountability for resource consumption.

### 9.3 Administrative Controls

RCC may implement:

- Membership validation.
- Resource reporting.
- Compliance monitoring.
- Usage audits.
- Access restrictions.

---

## 10. Monitoring and Audit

### 10.1 Monitoring

RCC may monitor:

- Resource utilisation.
- Membership records.
- Job accounting data.
- Policy compliance.

### 10.2 Audit

Audits may assess:

- Ownership validity.
- User eligibility.
- Membership accuracy.
- Resource usage patterns.
- Compliance with operational requirements.

---

## 11. Incident Management

### 11.1 Reporting

Users and Owners must report:

- Incorrect memberships.
- Unauthorised access.
- Governance concerns.
- Security incidents.

### 11.2 Investigation

RCC may investigate:

- Security incidents.
- Compliance breaches.
- Resource misuse.
- Administrative failures.

---

## 12. Lifecycle Management

### 12.1 Periodic Review

Accounting Groups may be reviewed periodically by RCC.

### 12.2 Changes

Changes requiring review include:

- Owner changes.
- Organisational restructures.
- Significant membership growth or decline
- Research program changes.

### 12.3 Retirement

Groups may be retired when:

- Research activities cease.
- Ownership ceases.
- Consolidation is required.
- RCC determines continued operation is unnecessary.

---

## 13. Compliance

All stakeholders must comply with:

- This SOP
- Bunya Conditions of Access
- RCC Operational Procedures
- UQ Policies and Procedures
- Information Security Requirements
- Research Governance Requirements

#### Non-Compliance

May result in:

- Administrative review
- Membership removal
- Slurm Accounting Group suspension
- Restriction of access to resources
- Restriction of HPC access

---

## 14. Related Documents

- Bunya Conditions of Access
- UQ Conditions of Access to RCC Infrastructure
- Responsible User Conduct SOP
- Bunya User Data Spaces Management SOP
- RCC User Guides

---

## 15. Revision History

| Version | Date | Description | Authorising Body |
|-----------|-----------|-----------|-----------|
| 1.0 | November 2026 | Initial Issue | RCC |

---

## 16. RACI Definitions

| Code | Definition |
|------|------------|
| R | Responsible |
| A | Accountable |
| C | Consulted |
| I | Informed |
| N | No involvement |

---

## 17. RACI Matrix

| Activity / Decision | Group Owner | Group Administrator | User | RCC |
|---------------------|-------------|---------------------|------|-----|
| Create Accounting Group | C | N | N | A/R |
| Approve Accounting Group | I | N | N | A/R |
| Add User | A | R | I | C |
| Remove User | A | R | I | C |
| Review Membership | A/R | C | I | C |
| Appoint Administrator | A/R | I | N | C |
| Maintain Group Details | A | R | N | C |
| Use Accounting String | I | I | A/R | N |
| Audit Compliance | C | C | I | A/R |
| Suspend Group | I | I | I | A/R |
| Retire Group | C | I | I | A/R |

---

## Appendix A – Supporting Information

Bunya Slurm Accounting Groups provide the foundation for tracking, reporting, governance, and accountability of HPC resource consumption.

Membership endorsement represents acceptance of responsibility for resource consumption undertaken by members of the group.

---

## Appendix B – Process Flow

1. Request Slurm Accounting Group
2. RCC Assessment
3. RCC Approval
4. Group Provisioning
5. Owner Registration
6. Membership Management
7. Resource Usage Reporting
8. Periodic Review
9. Group Retirement (where required)

**End of Document**


